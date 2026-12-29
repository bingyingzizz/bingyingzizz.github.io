# 把没有有限子覆盖的开覆盖扩充到极大
`imp.alexander-subbase` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `def.topology-base` 基与子基 + `def.compact` 紧 → `lem.alexander-subbase` Alexander 子基引理

若没有一个 $S_i$ 属于 $\mathcal M$，由极大性，加入 $S_i$ 后能取出有限子覆盖。因此 $X\setminus S_i$ 可由 $\mathcal M$ 的有限多个成员覆盖。把这 $n$ 组有限族合并，再添上 $U$，就覆盖了 $X$，矛盾。因此每个 $x$ 都属于某个 $\mathcal M$ 中的子基开集。它们组成子基覆盖，按假设有有限子覆盖，仍与 $\mathcal M$ 的选取矛盾。
