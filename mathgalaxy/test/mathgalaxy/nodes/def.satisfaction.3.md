# 满足关系　`def.satisfaction`　·　续页（第 3 页）
[在星图里打开](../#n=def.satisfaction)　·　第 1 页 [nodes/def.satisfaction.md](./def.satisfaction.md)　·　上一页 [nodes/def.satisfaction.2.md](./def.satisfaction.2.md)

## 陈述（续）
- $\mathfrak A\models(u=v)[s]$ 当且仅当 $u^{\mathfrak A}[s]=v^{\mathfrak A}[s]$。
- $\mathfrak A\models R(t_1,\ldots,t_n)[s]$ 当且仅当 $(t_1^{\mathfrak A}[s],\ldots,t_n^{\mathfrak A}[s])\in R^{\mathfrak A}$。
- $\mathfrak A\models\neg\varphi[s]$ 当且仅当 $\mathfrak A\not\models\varphi[s]$。
- $\mathfrak A\models(\varphi\wedge\psi)[s]$ 当且仅当两个子公式在同一赋值下都成立。
- $\mathfrak A\models\forall x\,\varphi[s]$ 当且仅当对每个 $a\in A$，都有 $\mathfrak A\models\varphi[s[x\mapsto a]]$。

> 续见 [nodes/def.satisfaction.4.md](./def.satisfaction.4.md)
