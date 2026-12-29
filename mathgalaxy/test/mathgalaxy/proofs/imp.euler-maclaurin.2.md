# Euler–Maclaurin 公式：逐区间分部积分再望远镜
`imp.euler-maclaurin` · 推出 · strong 边 · 根 `../`

`prop.bernoulli-identities` Bernoulli 数的生成函数与多项式恒等式 + `prop.integration-by-parts` 分部积分 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integrable-examples` 哪些函数可积 → `thm.euler-maclaurin` 欧拉–麦克劳林公式

端点不影响积分。）移项得
$$f(k)=\int_k^{k+1}f(x)\,dx+\frac{f(k)-f(k+1)}{2}+\int_k^{k+1}P_1(x)f'(x)\,dx .$$
**第二步**：对 $k=a,\ldots,b-1$ 求和，左端加 $f(b)$ 后得
$$\sum_{k=a}^{b}f(k)=\int_a^bf(x)\,dx+\frac{f(a)+f(b)}{2}+\int_a^bP_1(x)f'(x)\,dx .$$
**第三步（逐阶分部积分）**：记 $I_j:=\int_a^b\frac{P_j(x)}{j!}f^{(j)}(x)\,dx$（$1\le j\le 2m$），则第二步的最后一项是 $I_1$。对 $1\le j<2m$，在整数点外有 $P_j/j!=P_{j+1}'/(j+1)!$，$P_{j+1}$（$j+1\ge2$）在整数点连续，逐区间分部积分并求和，中间的边界项两两抵消，只剩 $a,b$ 两端，$P_{j+1}(a)=P_{j+1}(b)=B_{j+1}$：


> 续见 proofs/imp.euler-maclaurin.3.md
