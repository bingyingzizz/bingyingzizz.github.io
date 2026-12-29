# Jacobi 符号的乘性、互反律与补充公式
`imp.jacobi-laws-proof` · 推出 · strong 边 · 根 `../`

`def.jacobi-symbol` Jacobi 符号 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.quadratic-reciprocity` 二次互反律 + `prop.legendre-multiplicativity` Legendre 符号的完全积性 → `thm.jacobi-laws` Jacobi 符号的计算法则

**指数的奇偶性。** 对正奇数 $u$，令 $h(u)=(u-1)/2$、$k(u)=(u^2-1)/8$。对任意正奇数 $u,v$ 有
$$h(uv)=h(u)+h(v)+2h(u)h(v),\qquad k(uv)=k(u)+k(v)+8k(u)k(v).$$
因此取模 $2$ 后，乘积的指数与各因子指数之和同余。

> 续见 proofs/imp.jacobi-laws-proof.4.md
