# 将二次对偶球中的弱星逼近提升为原空间中的范数收敛
`imp.milman-pettis` · 推出 · strong 边 · 根 `../`

`thm.goldstine` Goldstine 定理 + `def.uniformly-convex` 一致凸 + `def.reflexive-space` 自反空间 + `def.net` 网 + `def.dual-banach` 连续对偶空间 + `def.weak-star-topology` 弱*拓扑 + `def.banach-space` Banach 空间 + `prop.operator-norm` 算子范数与最小有界常数 + `def.dependent-choice` 依赖选择原理 + `prop.weak-star-net` 弱星收敛的判据 + `def.topological-convergence` 极限（滤子/网） → `thm.milman-pettis` Milman–Pettis 定理

给定任意 $0<\eta<1$，由对偶范数定义并调整相位，可取单位泛函 $\varphi$ 使 $\operatorname{Re}\xi(\varphi)>1-\eta$。最终 $\|x_\alpha\|\ge\operatorname{Re}\varphi(x_\alpha)>1-\eta$，故 $\|x_\alpha\|\to1$。在尾网上令 $y_\alpha=x_\alpha/\|x_\alpha\|$，则 $\|y_\alpha-x_\alpha\|\to0$，对每个 $\psi\in X^*$，由算子范数

> 续见 proofs/imp.milman-pettis.4.md
