# 欧拉–麦克劳林公式　`thm.euler-maclaurin`
Euler–Maclaurin 求和公式
layer 33 · 定理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=thm.euler-maclaurin)　·　[节点索引](../index.md)

设 $m\ge1$ 为整数，$a<b$ 均为整数，$f\in C^{2m}[a,b]$。用 $B_j$ 表示 Bernoulli 数，$B_j(\{x\})$ 表示 Bernoulli 多项式的周期延拓，其中 $B_1(\{x\})=\{x\}-\tfrac12$。则
$$\sum_{k=a}^{b}f(k)=\int_a^b f(x)\,\mathrm{d}x+\frac{f(a)+f(b)}{2}+\sum_{r=1}^{m}\frac{B_{2r}}{(2r)!}\bigl(f^{(2r-1)}(b)-f^{(2r-1)}(a)\bigr)+R_m,$$
其中余项为
$$R_m=-\int_a^b\frac{B_{2m}(\{x\})}{(2m)!}\,f^{(2m)}(x)\,\mathrm{d}x .$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.euler-maclaurin.2.md)

refs: Apostol, Mathematical Analysis, Ch. 12；Graham–Knuth–Patashnik, Concrete Mathematics, Ch. 9

> 说明见 `notes/thm.euler-maclaurin.md`

引用：`thm.euler-maclaurin`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
