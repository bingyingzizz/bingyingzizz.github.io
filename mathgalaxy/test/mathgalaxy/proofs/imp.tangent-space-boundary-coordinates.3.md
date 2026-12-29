# 局部光滑延拓、Leibniz 律与坐标微分
`imp.tangent-space-boundary-coordinates` · 推出 · strong 边 · 根 `../`

`def.tangent-space-with-boundary` 切空间（含边界点） + `def.boundary-manifold` 带边流形 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `thm.chain-rule-multi` 多元链式法则 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 → `prop.tangent-space-boundary-coordinates` 带边切空间的坐标刻画

所以
$$L(f)=\sum_{i=1}^nL(x^i)\,\partial_iF(a).$$
这表明 $L$ 由 $n$ 个坐标值唯一决定。反过来，对任意 $v\in\mathbb R^n$，令 $L_v(f)=\sum_i v_i\partial_iF(a)$，上面的延拓独立性及普通乘积求导保证它是良定义的实线性点导子，且 $L_v(x^i)=v_i$。这给出所需线性同构及坐标基。零维时邻域可取单点，每个函数芽都为常数，因而只有零导子；坐标值组为空。

> 续见 proofs/imp.tangent-space-boundary-coordinates.4.md
