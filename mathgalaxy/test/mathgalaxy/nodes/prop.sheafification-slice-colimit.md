# 层化是切片上的余极限　`prop.sheafification-slice-colimit`
$T^{\#} \cong \varinjlim_{X \in \mathcal{C}/T} X$
layer 20 · 命题 · 层与拓扑 · 范畴论
[在星图里打开](../#n=prop.sheafification-slice-colimit)　·　[节点索引](../index.md)

设 $T$ 是小景 $\mathcal{C}$ 上的预层。则它的层化是切片范畴上的余极限

$$T^{\#} \;\cong\; \varinjlim_{X \in \mathcal{C}/T}\ X^{\sharp},$$

这里每个 $X$ 都看成它的关联层 $X^{\sharp} = h_{X}^{\#}$。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.sieve-covering-equivalent`](../nodes/prop.sieve-covering-equivalent.md) 覆盖筛的四条等价

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.sheafification-slice-colimit.2.md)

refs: Le Stum, An introduction to condensed mathematics, Exercise 3.26

## 说明
$\mathcal C/T$ 的对象为 $(X,t)$，其中 $t\in T(X)$。箭头 $u:(X,t)\to(Y,s)$ 满足 $T(u)s=t$。这里采用小景约定。

引用：`prop.sheafification-slice-colimit`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
