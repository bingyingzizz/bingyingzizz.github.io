# 用尾滤子对应网的全部极限
`imp.hausdorff-filter-limit-unique` · 推出 · strong 边 · 根 `../`

`prop.net-tail-filter-convergence` 网与尾滤子的收敛等价 + `prop.hausdorff-net-unique` 网的极限唯一性 → `prop.hausdorff-filter-limit-unique` Hausdorff 空间中滤子极限唯一

由 `prop.net-tail-filter-convergence`，每个网的极限集合与它的尾滤子的极限集合相同，每个滤子也有一个网实现其尾滤子。于是每个滤子至多有一个极限当且仅当每个网至多有一个极限。由 `prop.hausdorff-net-unique`，这正是 Hausdorff 性。
