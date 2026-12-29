# 等势　`def.equinumerous`　·　说明
根 `../`

等势只问两个集合的元素能否一一配对，因而对无限集同样有意义。它满足自反律、对称律和传递律，见 `prop.cardinal-comparison-laws`。

几个例子：
- $\mathbb N$ 与 $\mathbb N\times\mathbb N$ 等势，见 `prop.at-most-countable-criteria`。$\mathbb N$ 与 $\mathbb Z$、$\mathbb Q$ 也等势，见 `cor.integer-rational-countable`。
- $\mathbb R$ 与开区间 $(0,1)$ 等势，$y\mapsto\tfrac12\bigl(1+\tfrac{y}{1+|y|}\bigr)$ 是一个双射。
- $\mathbb N$ 与 $\mathbb R$ 不等势，见 `thm.real-uncountable`。

真子集可以与全集等势。例如 $n\mapsto2n$ 是从 $\mathbb N$ 到全体偶数的双射。有限集不会出现这种情形，见 `prop.finite-set-laws`。能与自己的真子集等势的集合称为 Dedekind 无限集，它们恰是含有可数子集的集合，见 `prop.dedekind-infinite`。
