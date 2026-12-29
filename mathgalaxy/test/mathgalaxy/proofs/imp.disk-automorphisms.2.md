# 移到原点后对映射及其逆用 Schwarz 引理
`imp.disk-automorphisms` · 推出 · strong 边 · 根 `../`

`lem.schwarz` Schwarz 引理 → `prop.disk-automorphisms` 单位圆盘的全纯自同构

**第二条。** 设 $F$ 是 $\mathbb D$ 的双全纯自映射，取唯一的 $a\in\mathbb D$ 使 $F(a)=0$。令 $G=F\circ\varphi_a^{-1}$，则 $G$ 及 $G^{-1}$ 都是固定原点的全纯自映射。由 Schwarz 引理，对 $w\in\mathbb D$ 有
$$|G(w)|\le|w|=|G^{-1}(G(w))|\le|G(w)|.$$
故 $|G(w)|=|w|$，再由等号条件，$G$ 是旋转 $w\mapsto e^{i\theta}w$，即 $F=e^{i\theta}\varphi_a$。反之，旋转与 $\varphi_a$ 都双全纯，复合也如此。

若 $F=e^{i\theta}\varphi_a$，则 $a$ 是 $F$ 的唯一零点，且 $e^{i\theta}=(1-|a|^2)F'(a)$，所以两者都由 $F$ 唯一确定。$F(0)=0$ 时 $a=0$，$F$ 是旋转。
