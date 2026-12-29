# 把无穷远点固定后确定多项式的次数
`imp.sphere-automorphisms` · 推出 · strong 边 · 根 `../`

`prop.mobius-group` 分式线性变换成群 + `prop.mobius-biholomorphic` 分式线性变换的球面全纯性 + `prop.sphere-meromorphic-rational` Riemann 球面上的亚纯函数恰为有理函数 + `thm.taylor-complex` 全纯函数的 Taylor 展开 + `thm.fundamental-algebra` 代数基本定理 → `thm.sphere-automorphisms` Riemann 球面的全纯自同构

由 `prop.mobius-biholomorphic`，分式线性变换都是球面的双全纯自映射。

反之，给定球面全纯自同构 $f$。若 $f(\infty)=a$ 有限，取 $T(w)=1/(w-a)$；否则取恒等变换。则 $g=T\circ f$ 固定 $\infty$，由单射性在有限平面没有极点。球面上的亚纯函数是有理函数，故 $g$ 是多项式：约成互素分子分母后，分母若非常数，由代数基本定理必有根，该根将是极点。

> 续见 proofs/imp.sphere-automorphisms.2.md
