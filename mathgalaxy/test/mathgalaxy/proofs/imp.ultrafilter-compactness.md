# 用互补集把无有限子覆盖转成滤子
`imp.ultrafilter-compactness` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `prop.ultrafilter-extension` 超滤子扩张与互补集判据 + `def.filter` 滤子 + `def.topological-convergence` 极限（滤子/网） → `prop.ultrafilter-compactness` 紧性的超滤子判据

若某个超滤子处处不收敛，每点都有不属于该滤子的邻域，其中含该点的开邻域也不属于滤子，故这些开集覆盖全空间。紧性给出有限子覆盖。由 `prop.ultrafilter-extension`，其中各成员的补集都属于这个超滤子，但这些补集的交为空，矛盾。反之，若开覆盖没有有限子覆盖，则其成员的补集的有限交全都非空。空交按全空间计算，这些交的所有超集构成滤子。由 `prop.ultrafilter-extension` 扩张到超滤子后，原覆盖的任何成员都不属于它。每点都落在某个覆盖成员中，所以这个超滤子没有极限。
