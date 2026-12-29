# Euler–Maclaurin 公式：逐区间分部积分再望远镜
`imp.euler-maclaurin` · 推出 · strong 边 · 根 `../`

`prop.bernoulli-identities` Bernoulli 数的生成函数与多项式恒等式 + `prop.integration-by-parts` 分部积分 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integrable-examples` 哪些函数可积 → `thm.euler-maclaurin` 欧拉–麦克劳林公式

设 $m\ge1$。由 `prop.bernoulli-identities`，有 $B_n(0)=B_n$，且 $n\ge2$ 时 $B_n(1)-B_n(0)=n\cdot0^{n-1}=0$。记 $P_n(x)=B_n(\{x\})$（周期 Bernoulli 多项式），则 $P_1(x)=\{x\}-\frac12$，且对 $n\ge2$，$P_n'=nP_{n-1}$（整数点外），$P_n$ 在整数点连续、值为 $B_n$；又 $B_{2r+1}=0$（$r\ge1$）。
**第一步**：在 $[k,k+1]$ 上分部积分（`prop.integration-by-parts`，$f\in C^{2m}$ 故可积），
$$\int_k^{k+1}P_1(x)f'(x)\,dx=\Bigl[(x-k-1/2)f(x)\Bigr]_k^{k+1}-\int_k^{k+1}f=\frac{f(k+1)+f(k)}{2}-\int_k^{k+1}f .$$
（这里分部积分用区间内部的多项式 $x-k-1/2$ 及其单侧端值，故右端点代入 $1/2$，左端点代入 $-1/2$。改动

> 续见 proofs/imp.euler-maclaurin.2.md
