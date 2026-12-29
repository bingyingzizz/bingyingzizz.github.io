# 把无穷远点固定后确定多项式的次数
`imp.sphere-automorphisms` · 推出 · strong 边 · 根 `../`

`prop.mobius-group` 分式线性变换成群 + `prop.mobius-biholomorphic` 分式线性变换的球面全纯性 + `prop.sphere-meromorphic-rational` Riemann 球面上的亚纯函数恰为有理函数 + `thm.taylor-complex` 全纯函数的 Taylor 展开 + `thm.fundamental-algebra` 代数基本定理 → `thm.sphere-automorphisms` Riemann 球面的全纯自同构

设该多项式次数为 $n\ge1$，首项系数为 $b$。在无穷远点的局部坐标中，$h(w)=1/g(1/w)$ 的 Taylor 展开首项是 $w^n/b$。因 $g^{-1}$ 在球面坐标中全纯，$k(w)=1/g^{-1}(1/w)$ 是 $h$ 在零点附近的全纯逆，且 $k(0)=0$。若 $n>1$，把 $h$ 的展开代入 $k$ 的 Taylor 展开，复合后没有一次项，与 $k(h(w))=w$ 矛盾，故 $n=1$。因此 $g$ 是一次仿射变换。由分式线性变换的群结构，$f=T^{-1}\circ g$ 仍是分式线性变换。
