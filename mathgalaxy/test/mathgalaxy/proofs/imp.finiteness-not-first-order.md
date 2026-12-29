# 加入“至少有 $n$ 个元素”的语句并用紧致性
`imp.finiteness-not-first-order` · 推出 · strong 边 · 根 `../`

`thm.compactness` 紧致性定理 + `def.satisfaction` 满足关系 → `cor.finiteness-not-first-order` 有限性不能由一阶语句刻画

对 $n\ge2$ 令
$$\theta_n=\exists x_1\cdots\exists x_n\,\bigwedge_{1\le i<j\le n}\neg(x_i=x_j).$$
由满足关系的定义，一个结构满足 $\theta_n$，当且仅当其论域至少有 $n$ 个元素。

**第 1 条。** 取 $\Gamma=\Sigma\cup\{\theta_n:n\ge2\}$。$\Gamma$ 的任一有限子集只含有限多个 $\theta_n$，可取 $N\ge2$ 为这些下标的共同上界。按假设，$\Sigma$ 有至少含 $N$ 个元素的有限模型，它满足该有限子集。由紧致性，$\Gamma$ 可满足。$\Gamma$ 由语句组成，所得结构就是 $\Gamma$ 的模型。它满足每个 $\theta_n$，所以论域无限，同时它是 $\Sigma$ 的模型。

> 续见 proofs/imp.finiteness-not-first-order.2.md
