# Bianchi 恒等式与柱面上的插值联络
`imp.chern-weil` · 推出 · strong 边 · 根 `../`

`def.vector-bundle-connection` 向量丛上的联络与曲率 + `def.invariant-polynomial` 不变多项式 + `def.de-rham-complex` de Rham 上同调 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `def.vector-bundle` 向量丛 → `thm.chern-weil` 陈–Weil 同态

任一联络都是局部的。若截面 $s$ 在 $p$ 的开邻域 $U$ 上为零，取从属于 $\{U,B\setminus\{p\}\}$ 的单位分解，其中对应 $U$ 的函数 $\chi$ 在 $p$ 附近恒为一，且 $\chi s=0$。于是 $0=\nabla(\chi s)=\mathrm d\chi\otimes s+\chi\nabla s$ 在 $p$ 处给出 $(\nabla s)_p=0$。所以联络可以限制到开集，用局部标架计算。对标量函数 $f$，两种写法 $f\alpha\otimes s=\alpha\otimes fs$ 经外协变微分都得到 

> 续见 proofs/imp.chern-weil.3.md
