# 尾滤子与补集的二择一判据
`imp.net-universal-ultrafilter` · 推出 · strong 边 · 根 `../`

`prop.net-tail-filter-convergence` 网与尾滤子的收敛等价 + `prop.ultrafilter-extension` 超滤子扩张与互补集判据 → `prop.net-universal-ultrafilter` 万有网与超滤子

**超滤子与万有网。** 若对 $X$ 的每个子集，网最终落在其中或最终落在其补集中，就称它为万有网。这等于说，尾滤子对每个子集与其补集必含其一。由 `prop.ultrafilter-extension` 的互补集判据，网是万有网当且仅当它的尾滤子是超滤子。每个超滤子也都是某个万有网的尾滤子，由 `prop.net-tail-filter-convergence`，取该命题构造的网即可。
