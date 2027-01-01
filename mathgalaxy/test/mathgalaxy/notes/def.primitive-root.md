# 原根　`def.primitive-root`　·　说明
根 `../`

由 `prop.cyclic-model`，阶等于单位群阶恰好等价于生成整个单位群。若存在原根，`prop.order-of-power` 给出所有原根：固定一个原根 $g$，当且仅当 $\gcd(k,\varphi(n))=1$ 时 $g^k$ 也是原根。它们共有 $\varphi(\varphi(n))$ 个不同的剩余类。并非每个模数都有原根；模 $8$ 时四个单位的平方均为 $1$，故没有阶为 $4$ 的单位。模 $1$ 时平凡群的唯一元素是原根。

作为 `def.cyclic-group` 中生成元概念的特例，此处把群取成模 $n$ 的单位群；整数 $g$ 表示其中的类 $[g]$。由 `prop.zmodn-units`，该群阶为 $\varphi(n)$，因此 $\operatorname{ord}_n(g)=\varphi(n)$ 与 $[g]$ 为生成元等价。
