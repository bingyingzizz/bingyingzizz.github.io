# 一致收敛与一致 Cauchy 的上确界判据　`prop.uniform-sup-criterion`
一致收敛与一致 Cauchy 的上确界判据
layer 24 · 命题 · 函数列、幂级数与初等函数 · 数学分析
[在星图里打开](../#n=prop.uniform-sup-criterion)　·　[节点索引](../index.md)

所属主题 · [一致收敛](./def.uniform-convergence.md)

设 $f_n,f:X\to\mathbb R$。对非负误差在扩充实数中取上确界，空集上的值约定为零。则
$$f_n \rightrightarrows f\iff\sup_{x\in X}|f_n(x)-f(x)|\to0.$$
同样，$(f_n)$ 是一致 Cauchy 列当且仅当
$$\sup_{x\in X}|f_m(x)-f_n(x)|\to0\quad(m,n\to\infty).$$
这里双指标趋于零是指给定任意正误差后，两个下标都足够大时上确界就小于该误差。各函数本身不必有界。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.uniform-sup-criterion.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.uniform-sup-criterion.5.md)

refs: J. Lebl, Basic Analysis I, v6.3, Proposition 6.1.10, p. 231（有界函数；无界函数和双指标情形见证明）

引用：`prop.uniform-sup-criterion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
