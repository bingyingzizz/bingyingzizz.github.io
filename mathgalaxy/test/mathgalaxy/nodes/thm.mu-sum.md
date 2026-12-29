# Möbius 和的恒等式　`thm.mu-sum`
$\mu$ 的和：只有 $n=1$ 剩下 $1$
layer 21 · 定理 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=thm.mu-sum)　·　[节点索引](../index.md)

所属主题 · [Möbius 函数](./def.mobius-function.md)

对 $n \ge 1$，

$$\sum_{d \mid n} \mu(d) = \begin{cases} 1, & n = 1, \\ 0, & n > 1 . \end{cases}$$
此外，$\mu$ 积性但非完全积性。上式即 $\mu*\mathbf1=\varepsilon$，其中卷积见 `def.dirichlet-convolution`。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.mu-sum.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.mu-sum.4.md)

refs: 华罗庚《数论导引》第六章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Theorem 16.3, p. 87, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
把 $\mu$ 对所有正因子求和后，只有 $n=1$ 时结果非零。这个消去性质是 Möbius 反演的关键。例如 $n=6$ 时，四个因子的贡献依次为 $1,-1,-1,1$。

引用：`thm.mu-sum`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
