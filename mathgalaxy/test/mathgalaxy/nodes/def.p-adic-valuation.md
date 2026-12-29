# 有理数上的 p 进赋值　`def.p-adic-valuation`
有理数上的 p 进赋值
layer 18 · 定义 · 整除与同余 · 数论
[在星图里打开](../#n=def.p-adic-valuation)　·　[节点索引](../index.md)

相关性质与结果 · [p 进赋值的基本性质](./lem.valuation-laws.md) · [素数幂二项式系数的赋值](./lem.binomial-prime-power-valuation.md)

固定素数 $p$。定义 $\operatorname{ord}_p(0)=+\infty$；对于非零有理数 $x=p^m a/b$，其中 $m\in\mathbb Z$，$a,b\in\mathbb Z$ 且 $p\nmid ab$，令 $\operatorname{ord}_p(x)=m$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.p-adic-valuation.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.p-adic-valuation.3.md)

refs: A. Sutherland, MIT 18.095, Lecture 1 (IAP 2015), §1.2 Absolute values, Definition 1.16, p. 4

## 说明
对非零分数 $u/v$，由 `thm.fundamental-arithmetic` 将分子分母中的 $p$ 因子分别提出，指数之差就是 $m$。若 $u/v=u'/v'$，比较 $uv'=u'v$ 两边的 $p$ 指数可知差值与表示无关。乘法与加法估计见 `lem.valuation-laws`。

引用：`def.p-adic-valuation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
