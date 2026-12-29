# 把向量分成平面分量与垂直分量
`imp.plane-projection` · 推出 · strong 边 · 根 `../`

`def.orthogonal-projection` 正交投影 + `def.orthogonal-complement` 正交补 → `ex.plane-projection` 到坐标平面的投影

记 $e_1,e_2,e_3$ 为标准基，则 $W=\operatorname{span}(e_1,e_2)$。向量 $v=(x,y,z)$ 属于 $W^\perp$，当且仅当 $x=\langle e_1,v\rangle=0$ 且 $y=\langle e_2,v\rangle=0$，故
$$W^\perp=\{(0,0,z):z\in\mathbb R\}.$$
每个 $b=(b_1,b_2,b_3)$ 都有分解
$$b=(b_1,b_2,0)+(0,0,b_3),$$
两项分别属于 $W$ 和 $W^\perp$。因为 $W\cap W^\perp=\{0\}$，这样的分解唯一，所以 $\mathbb R^3=W\oplus W^\perp$。按 `def.orthogonal-projection` 的定义，$b$ 的投影是 $(b_1,b_2,0)$。令 $b$ 依次取 $e_1,e_2,e_3$，投影矩阵的三列为 $e_1,e_2,0$，即 $P=\operatorname{diag}(1,1,0)$。
