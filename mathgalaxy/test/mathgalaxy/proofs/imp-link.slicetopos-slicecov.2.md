# 利用切片箭头的唯一提升
`imp-link.slicetopos-slicecov` · 推出 · strong 边 · 根 `../`

`def.slice-category` 切片范畴 + `def.sieve` 筛 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.induced-topology` 诱导拓扑 + `prop.sieve-covering-equivalent` 覆盖筛的四条等价 + `thm.sheafification` 层化 → `prop.slice-covering-sieve` 切片里的覆盖筛

把底层覆盖筛通过该对应搬到切片，最大筛、拉回稳定性和传递性逐条继承，故得到拓扑。对任意层 $H$，切片筛上取值于 $j_T^*H$ 的匹配族正是对应底层筛上取值于 $H$ 的匹配族，粘合也相同，故限制保持层。反之，任何使所有这些限制仍为层的拓扑，其覆盖筛在底层都使所有层满足唯一粘合。也就是说，记底层筛为 $S$，对每个层 $H$，限制 $\operatorname{Hom}(h_X,H)\to\operatorname{Hom}(S,H)$ 是双射。由层化的泛性质，典范态射 $S^\sharp\to h_X^\sharp$ 对每个层诱导态射集双射，因而是同构：分别以源和靶为测试对象，先得到左逆，再由单射性得到

> 续见 proofs/imp-link.slicetopos-slicecov.3.md
