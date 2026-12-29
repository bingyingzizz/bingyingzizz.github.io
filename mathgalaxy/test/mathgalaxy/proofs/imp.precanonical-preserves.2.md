# 对任意层检验余积和商的泛性质
`imp.precanonical-preserves` · 推出 · strong 边 · 根 `../`

`prop.precanonical-sheaf` 预标准拓扑下的层 + `prop.precanonical-subcanonical` 预标准拓扑的次标准性 + `lem.yoneda` 米田引理 → `prop.precanonical-preserves` 余积与商在层范畴中不变

对等价关系 $R\rightrightarrows X$ 的商映射 $q:X\to X/R$，同理有
$$\operatorname{Hom}(h_{X/R},F)\cong F(X/R)
\cong\operatorname{Eq}\bigl(\operatorname{Hom}(h_X,F)\rightrightarrows\operatorname{Hom}(h_R,F)\bigr).$$
复合 $h_q$ 对应这个等化子的含入。因此 $h_q$ 是这对箭头在层范畴中的余等化子，正是所求的商。
