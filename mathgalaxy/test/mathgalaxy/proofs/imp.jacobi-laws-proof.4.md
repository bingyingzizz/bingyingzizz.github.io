# Jacobi 符号的乘性、互反律与补充公式
`imp.jacobi-laws-proof` · 推出 · strong 边 · 根 `../`

`def.jacobi-symbol` Jacobi 符号 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.quadratic-reciprocity` 二次互反律 + `prop.legendre-multiplicativity` Legendre 符号的完全积性 → `thm.jacobi-laws` Jacobi 符号的计算法则

**互反与补充公式。** 若 $\gcd(m,n)=1$，则每对 $p_i,q_j$ 都是不同的奇素数。由乘性和二次互反律，
$$\left(\frac{m}{n}\right)\left(\frac{n}{m}\right)=\prod_{i,j}\left(\frac{p_i}{q_j}\right)\left(\frac{q_j}{p_i}\right)=(-1)^{\sum_{i,j}h(p_i)h(q_j)}=(-1)^{h(m)h(n)}.$$
最后一步只用了指数的奇偶性。对各 $q_j$ 分别应用素数模的两条补充公式，得到
$$\left(\frac{-1}{n}\right)=(-1)^{\sum_j h(q_j)}=(-1)^{h(n)},\qquad \left(\frac{2}{n}\right)=(-1)^{\sum_j k(q_j)}=(-1)^{k(n)}.$$

> Jacobi 符号对分子的积性用到 Legendre 符号的完全积性，对分母的积性来自定义。奇互素模数间的互反律由素数情形展开得到。
