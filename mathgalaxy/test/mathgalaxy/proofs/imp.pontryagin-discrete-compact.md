# 把单向结论用于对偶群，再由求值返回原群
`imp.pontryagin-discrete-compact` · 推出 · strong 边 · 根 `../`

`lem.pontryagin-dual-topology` 紧开拓扑与对偶群 + `thm.pontryagin-van-kampen` Pontryagin–van Kampen 对偶 → `prop.pontryagin-discrete-compact-duality` 离散群与紧群的对偶

对取值在圆群中的连续特征标使用紧开拓扑。由 `lem.pontryagin-dual-topology`，离散群的对偶是紧 Hausdorff 群，紧群的对偶离散。若 $\widehat M$ 紧，则其对偶离散；若 $\widehat M$ 离散，则其对偶紧。由 `thm.pontryagin-van-kampen`，这个双对偶与 $M$ 自然同胚且同构，故两个逆向蕴含都成立。由于离散群和紧群在对偶下互换，原反等价限制到这两个满子范畴仍为反等价。
