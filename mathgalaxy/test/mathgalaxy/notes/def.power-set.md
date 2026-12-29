# 幂集 𝒫(X)　`def.power-set`　·　说明
根 `../`

幂集存在且唯一，并且总是非空，见 `prop.power-set-existence`。例如 $\mathcal P(\{0,1\})=\{\emptyset,\{0\},\{1\},\{0,1\}\}$ 有四个元素。

给出 $X$ 的一个子集，相当于对 $X$ 的每个元素决定取或不取，见 `prop.power-set-binary-functions`。有限集的子集个数见 `cor.finite-power-set-count`。

许多结构都定义在幂集上。$X$ 上的拓扑、集合环、$\sigma$-代数和单调类都是 $\mathcal{P}(X)$ 的子集，外测度是函数 $\mu^* : \mathcal{P}(X) \to [0, +\infty]$。由 $\mathcal{E}\subseteq\mathcal P(X)$ 生成的 $\sigma$-代数，是所有包含 $\mathcal{E}$ 的 $\sigma$-代数的交。$\mathcal{P}(X)$ 本身就是这样的 $\sigma$-代数，所以取交的族非空，见 `def.generated-sigma`。
