import pandas as pd, numpy as np, time, json
import networkx as nx

from pathlib import Path
ARTIFACTS = Path(__file__).resolve().parent / '_artifacts'

t0 = time.time()
df = pd.read_parquet(ARTIFACTS / 'df_features.parquet')

G = nx.Graph()
gang_groups = df[df['gang_affiliation'] == 'yes'].groupby('gang_id')['criminal_id'].apply(lambda x: list(set(x)))
for gid, members in gang_groups.items():
    if gid == 'Unknown' or len(members) < 2:
        continue
    for i in range(len(members)):
        for j in range(i + 1, len(members)):
            G.add_edge(members[i], members[j], type='gang', gang=gid)
print('gang edges done', time.time() - t0, 'edges', G.number_of_edges(), flush=True)

co_rows = df[df['co_offenders'] != 'Unknown'][['criminal_id', 'co_offenders']]
for _, row in co_rows.iterrows():
    a = row['criminal_id']
    for b in str(row['co_offenders']).split(';'):
        b = b.strip()
        if b and b != a:
            G.add_edge(a, b, type='co_offend')
print('graph built', time.time() - t0, 'nodes', G.number_of_nodes(), 'edges', G.number_of_edges(), flush=True)

components = sorted(nx.connected_components(G), key=len, reverse=True)
print('components', len(components), 'largest', len(components[0]) if components else 0, flush=True)

degree_centrality = nx.degree_centrality(G)
print('centrality done', time.time() - t0, flush=True)
top_central = sorted(degree_centrality.items(), key=lambda x: -x[1])[:15]

degree_sorted = sorted(G.degree, key=lambda x: -x[1])
sub_nodes = set()
for node, deg in degree_sorted:
    if len(sub_nodes) >= 160:
        break
    sub_nodes.add(node)
    neighbors = list(G.neighbors(node))
    for nb in neighbors[:6]:
        if len(sub_nodes) >= 160:
            break
        sub_nodes.add(nb)
SG = G.subgraph(sub_nodes).copy()
print('subgraph nodes', SG.number_of_nodes(), 'edges', SG.number_of_edges(), time.time() - t0, flush=True)
name_lookup = df.drop_duplicates('criminal_id').set_index('criminal_id')
top_central_info = []
for node, cent in top_central:
    if node in name_lookup.index:
        row = name_lookup.loc[node]
        top_central_info.append({
            'criminal_id': node,
            'name': row['criminal_name'],
            'degree_centrality': round(cent, 4),
            'connections': G.degree[node],
        })

pos = nx.spring_layout(SG, seed=42, k=0.6, iterations=60)
print('layout done', time.time() - t0, flush=True)

network_nodes = []
for n in SG.nodes():
    gang = name_lookup.loc[n, 'gang_id'] if n in name_lookup.index else 'Unknown'
    network_nodes.append({'id': n, 'x': float(pos[n][0]), 'y': float(pos[n][1]),
                           'degree': SG.degree[n], 'gang_id': gang})
network_edges = []
for u, v, d in SG.edges(data=True):
    network_edges.append({'source': u, 'target': v,
                           'x0': float(pos[u][0]), 'y0': float(pos[u][1]),
                           'x1': float(pos[v][0]), 'y1': float(pos[v][1]),
                           'type': d.get('type', 'co_offend')})

network_output = {
    'nodes': network_nodes,
    'edges': network_edges,
    'top_central': top_central_info,
    'total_nodes': G.number_of_nodes(),
    'total_edges': G.number_of_edges(),
    'num_components': len(components),
    'largest_component': len(components[0]) if components else 0,
}
with open(ARTIFACTS / 'network_data.json', 'w') as f:
    json.dump(network_output, f, default=str)

print('TOTAL', time.time() - t0, flush=True)
