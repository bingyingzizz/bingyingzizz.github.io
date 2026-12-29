# 函数极限　`def.function-limit`　·　续页（第 2 页）
[在星图里打开](../#n=def.function-limit)　·　第 1 页 [nodes/def.function-limit.md](./def.function-limit.md)

## 陈述（续）
设 $f:D\to\mathbb R$，$x_0$ 是 $D\subseteq\mathbb R$ 的聚点，$L\in\mathbb R$。称 $\lim_{x\to x_0} f(x)=L$，若

$$\forall\varepsilon>0,\ \exists\delta>0,\ \forall x\in D,\quad 0<|x-x_0|<\delta\implies |f(x)-L|<\varepsilon.$$

满足 $0<|x-x_0|<\delta$ 的实数 $x$ 组成 $x_0$ 的一个**去心邻域**。$f$ 在 $x_0$ 处是否有定义、取何值，都不影响这个极限。

当 $D$ 无上界时，$\lim_{x\to+\infty}f(x)=L$ 指对每个 $\varepsilon>0$，存在 $M>0$，使所有满足 $x>M$ 的 $x\in D$ 都有 $|f(x)-L|<\varepsilon$。当 $D$ 无下界时，把 $x>M$ 换为 $x<-M$ 就得到 $x\to-\infty$ 的定义。若函数值趋于 $+\infty$ 或 $-\infty$，则分别要求对任意 $B>0$，在相应的范围内有 $f(x)>B$ 或 $f(x)<-B$。自变量只从一侧逼近的情形见 `def.function-limit-onesided`。

> 续见 [nodes/def.function-limit.3.md](./def.function-limit.3.md)
