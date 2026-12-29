# 完美配对　`def.perfect-pairing`　·　续页（第 2 页）
[在星图里打开](../#n=def.perfect-pairing)　·　第 1 页 [nodes/def.perfect-pairing.md](./def.perfect-pairing.md)

## 陈述（续）
设 $X, Y$ 是 $\mathbb{K}$ 上的赋范空间，$\langle\cdot,\cdot\rangle : X \times Y \to \mathbb{K}$ 是双线性映射。称它是**完美配对**，若

1. **非退化**：$\langle x, y\rangle = 0$ 对一切 $y$ 成立 $\implies x = 0$；$\langle x, y\rangle = 0$ 对一切 $x$ 成立 $\implies y = 0$；
2. **有界**：$|\langle x, y\rangle| \le \|x\|\,\|y\|$；
3. **两侧都定范**：$\|x\| = \sup_{\|y\| \le 1} |\langle x, y\rangle|$，$\|y\| = \sup_{\|x\| \le 1} |\langle x, y\rangle|$。

第二条使固定一个变量后得到的线性泛函连续。第三条恰好说两侧的诱导映射 $x\mapsto\langle x,\cdot\rangle\in Y^*$ 与 $y\mapsto\langle\cdot,y\rangle\in X^*$ 都保范，未要求它们满射。

> 续见 [nodes/def.perfect-pairing.3.md](./def.perfect-pairing.3.md)
