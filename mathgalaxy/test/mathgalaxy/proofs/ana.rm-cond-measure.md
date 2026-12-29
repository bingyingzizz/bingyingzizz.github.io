# 整值测度 $\leftrightarrow$ Riesz–Markov：连续函数上的赋值
`ana.rm-cond-measure` · 类比（弱边） · weak 边 · 根 `../`

`def.cond-measure` 整值测度 → `thm.riesz-markov` Riesz–Markov 表示

两种情形都用连续函数上的线性泛函描述测度。

- 经典情形中，底空间是局部紧 Hausdorff 空间。连续紧支实值函数空间 $C_c(X)$ 上的正线性泛函与 Radon 测度一一对应。
- 凝聚态情形中，整值测度的群定义为 $\operatorname{Hom}_{\mathbb{Z}}(C(S,\mathbb{Z}),\mathbb{Z})$，其中 $S$ 是投射有限集，整数群取离散拓扑。

Riesz–Markov 定理从正线性泛函构造可数可加的测度。整值测度在开闭集的示性函数上的值给出该集合的质量。这里仅用到有限可加性。若一列两两不交的开闭集的并仍是开闭集，则该并是紧的，从这列集合中可取出有限子覆盖，故其余各项都为空。
