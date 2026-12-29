# 距离函数的 Lipschitz 性、补集分支中的定半径小球
`imp.q23-runge-exhaustion` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.compact` 紧 + `def.connected` 连通与连通分量 → `prop.planar-runge-exhaustion` 平面开集的 Runge 穷竭

*证明。* 设 $z\notin K_n$。若 $z\notin\Omega$ 则 $\operatorname{dist}(z,\mathbb{C}\setminus\Omega)=0<1/n$；若 $z\in\Omega$ 则 $|z|>n$ 或 $\operatorname{dist}(z,\mathbb{C}\setminus\Omega)<1/n$。所以 $\mathbb{C}\setminus K_n\subset\{|z|>n\}\cup\{\operatorname{dist}(z,\mathbb{C}\setminus\Omega)<1/n\}$。$\{|z|>n\}$ 连通无界且含于补集，所以有界分支 $D$ 不与它相交，$D\subset\{\operatorname{dist}(z,\mathbb{C}\setminus\Omega)<1/n\}$。取 $z\in D$，有 $w\in\mathbb{C}\setminus\Omega$ 使 $|z-w|<1/n$。球 $B(w,1/n)$ 的每个点 $y$ 满足 $\operatorname{dist}(y,\mathbb{C}\setminus\Omega)\le|y-w|<1/n$，故 

> 续见 proofs/imp.q23-runge-exhaustion.3.md
