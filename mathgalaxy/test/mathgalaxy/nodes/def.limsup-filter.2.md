# 上、下极限（滤子/网）　`def.limsup-filter`　·　续页（第 2 页）
[在星图里打开](../#n=def.limsup-filter)　·　第 1 页 [nodes/def.limsup-filter.md](./def.limsup-filter.md)

## 陈述（续）
设 $X$ 为集合，$\mathcal F$ 为 $X$ 上的滤子（不含空集），$f:X\to\overline{\mathbb R}$。沿滤子取**上极限与下极限**，分别定义为

$$\limsup_{x\to\mathcal F} f(x)=\inf_{A\in\mathcal F}\sup_{x\in A}f(x),$$

$$\liminf_{x\to\mathcal F} f(x)=\sup_{A\in\mathcal F}\inf_{x\in A}f(x).$$

所有上、下确界都在扩充实数系 $\overline{\mathbb R}$ 中取，因此总有定义，即使函数无界也不例外。

对非空有向指标集 $(D,\le)$ 上的网 $u:D\to\overline{\mathbb R}$，令 $\mathcal F_D$ 为由指标尾集 $T_\lambda=\{\mu\in D:\mu\ge\lambda\}$ 生成的滤子。写 $u_\lambda=u(\lambda)$。网的上、下极限分别定义为 $\limsup_\lambda u_\lambda=\limsup_{\lambda\to\mathcal F_D}u(\lambda)$ 和 $\liminf_\lambda u_\lambda=\liminf_{\lambda\to\mathcal F_D}u(\lambda)$。

> 续见 [nodes/def.limsup-filter.3.md](./def.limsup-filter.3.md)
