# 局部光滑延拓、Leibniz 律与坐标微分
`imp.tangent-space-boundary-coordinates` · 推出 · strong 边 · 根 `../`

`def.tangent-space-with-boundary` 切空间（含边界点） + `def.boundary-manifold` 带边流形 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `thm.chain-rule-multi` 多元链式法则 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 → `prop.tangent-space-boundary-coordinates` 带边切空间的坐标刻画

**曲线及法向。** 若 $p$ 有欧氏开集图卡，`prop.tangent-space-coordinates` 的曲线坐标速度给出与 $\mathbb R^n$ 的线性同构。沿曲线对函数求导恰等于其坐标速度作用在坐标微分上，所以和上面的导子对应一致。若 $p$ 在半空间的边界，双侧域内曲线的末坐标函数在时间零处取局部最大值 $0$，其导数为零（左右差商符号相反）。任意末分量为零的向量则由图卡超平面中的双侧直线曲线给出。因此这些曲线速度只有坐标末分量为零的

> 续见 proofs/imp.tangent-space-boundary-coordinates.6.md
