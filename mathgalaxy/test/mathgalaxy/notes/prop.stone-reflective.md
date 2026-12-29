# Stone 空间是紧 Hausdorff 空间的反射子范畴　`prop.stone-reflective`　·　说明
根 `../`

这是 `prop.td-reflective` 的反射在 $\mathbf{CHaus}$ 上的限制。只把拓扑空间换成紧 Hausdorff 空间还不够，须另证连通分量商没有离开 $\mathbf{CHaus}$。紧性由连续满像得到。一般拓扑空间的连通分量商未必是 Hausdorff 空间，这里用 `prop.component-clopen` 给出的闭开集分离不同分量，才得到 Hausdorff 性。
