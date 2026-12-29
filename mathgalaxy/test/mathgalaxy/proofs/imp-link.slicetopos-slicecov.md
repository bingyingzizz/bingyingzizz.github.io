# 利用切片箭头的唯一提升
`imp-link.slicetopos-slicecov` · 推出 · strong 边 · 根 `../`

`def.slice-category` 切片范畴 + `def.sieve` 筛 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.induced-topology` 诱导拓扑 + `prop.sieve-covering-equivalent` 覆盖筛的四条等价 + `thm.sheafification` 层化 → `prop.slice-covering-sieve` 切片里的覆盖筛

固定 $(X,s)$。映向它的切片箭头由底层箭头 $f:Y\to X$ 唯一确定，因为源截面必须是 $T(f)s$。再预合成 $g:Z\to Y$ 时，源截面成为 $T(g)T(f)s=T(fg)s$。因此筛与 $X$ 上的筛一一对应，且此对应交换拉回。按截面对 $R(Y,t)$ 作不交并时，某一底层箭头至多出现在一个分支，这正是 $j_{T!}R$ 的逐点描述。

> 续见 proofs/imp-link.slicetopos-slicecov.2.md
