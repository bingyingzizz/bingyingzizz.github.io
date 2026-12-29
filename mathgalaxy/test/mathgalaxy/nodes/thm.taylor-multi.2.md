# 多元 Taylor 公式　`thm.taylor-multi`　·　续页（第 2 页）
[在星图里打开](../#n=thm.taylor-multi)　·　第 1 页 [nodes/thm.taylor-multi.md](./thm.taylor-multi.md)

## 陈述（续）
设 $U \subseteq \mathbb{R}^{n}$ 开，$f : U \to \mathbb{R}$ 是 $C^{k+1}$，$k\ge0$ 为整数，$a \in U$。对多重指标 $\alpha$，记 $D^\alpha f=\partial^\alpha f$，其余记号见 `def.multi-index`。则对 $h$ 充分小，

$$f(a + h) = \sum_{|\alpha| \le k} \frac{D^{\alpha} f(a)}{\alpha!}\, h^{\alpha} + R_k(h)$$

其中余项可写成（某个 $\theta \in (0,1)$）

$$R_k(h) = \sum_{|\alpha| = k+1} \frac{D^{\alpha} f(a + \theta h)}{\alpha!}\, h^{\alpha} = O\bigl(\|h\|^{k+1}\bigr)$$

> 续见 [nodes/thm.taylor-multi.3.md](./thm.taylor-multi.3.md)
