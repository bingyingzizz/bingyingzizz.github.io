# 改进有理上界并用最小分母反证
`imp.rational-gap` · 推出 · strong 边 · 根 `../`

`prop.nat-well-order` 自然数的良序性 + `def.bound` 界与确界 + `thm.rat-ordered-field` ℚ 是有序域 + `prop.order-rules` 序与四则运算 → `ex.rational-gap` 有理数域中的确界缺口

有 $1\in A$，且 $2$ 是上界。若 $A$ 在 $\mathbb Q$ 中有上确界 $s$（见 `def.bound`），则 $1\le s\le 2$。令
$$t=\frac{2s+2}{s+2},\qquad t-s=\frac{2-s^2}{s+2},\qquad t^2-2=\frac{2(s^2-2)}{(s+2)^2}.$$
若 $s^2<2$，则 $t>s$ 且 $t\in A$，与上界矛盾。若 $s^2>2$，则 $0<t<s$ 且 $t^2>2$。由 `prop.order-rules`，任何 $q\ge t$ 都有 $q^2\ge t^2>2$，所以 $t$ 是更小的上界。

只剩 $s^2=2$，此时 $1<s<2$。由 `prop.nat-well-order`，在 $s=m/n$ 的所有正整数表示中取分母 $n$ 最小的一组。由 $m^2=2n^2$ 得 $m(m-n)=n(2n-m)$，故
$$s=\frac{2n-m}{m-n}.$$
由 $n<m<2n$，新分子为正且 $0<m-n<n$，与分母的最小性矛盾。
