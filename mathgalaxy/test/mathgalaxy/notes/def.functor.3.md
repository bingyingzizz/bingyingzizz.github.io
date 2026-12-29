# 函子　`def.functor`　·　说明
根 `../`

$M \mapsto M^{gr} = \langle x_g \ (g \in M) \mid x_g x_h = x_{gh} \rangle$，见 `prop.monoid-group-completion`。
- $\mathbf{Top}^{\mathrm{op}} \to \mathbf{Cat}$：$(X, \tau) \mapsto \operatorname{Open}(X)$（见 `def.open-set-category`）。连续映射 $f:X\to Y$ 给出保包含关系的逆像映射 $f^{-1}:\operatorname{Open}(Y)\to\operatorname{Open}(X)$。反变性来自 $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$。
