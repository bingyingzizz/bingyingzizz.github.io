# 对任意层检验余积和商的泛性质
`imp.precanonical-preserves` · 推出 · strong 边 · 根 `../`

`prop.precanonical-sheaf` 预标准拓扑下的层 + `prop.precanonical-subcanonical` 预标准拓扑的次标准性 + `lem.yoneda` 米田引理 → `prop.precanonical-preserves` 余积与商在层范畴中不变

由 `prop.precanonical-subcanonical`，可表示预层均为层。由 `prop.precanonical-sheaf`，任意层 $F$ 都把有限余积变成积，并把内部等价关系的商变成等化子。记 $h_X=\operatorname{Hom}_{\mathcal C}(-,X)$。将 `lem.yoneda` 用于反范畴 $\mathcal C^{\mathrm{op}}$，得到自然同构
$$\operatorname{Hom}(h_{\coprod_i X_i},F)\cong F(\coprod_i X_i)
\cong\prod_i F(X_i)\cong\prod_i\operatorname{Hom}(h_{X_i},F).$$
这些映射由各个余积含入诱导，故给出层范畴中的余积泛性质。空族的情形正是 $F(0)$ 为单点集，因而 $h_0$ 是始对象。

> 续见 proofs/imp.precanonical-preserves.2.md
