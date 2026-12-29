# 伴随函子定理　`thm.saft`　·　说明
根 `../`

这里要求 $\mathcal D$ 本身是小范畴。对每个 $X$，所有箭头 $X\to G(Y)$ 构成一个集合，因此可用整个逗号范畴作小极限的指标。若只知道 $\mathcal D$ 局部小且有所有小极限，就不能由此断定该指标范畴小。

由 `prop.small-complete-preorder`，满足假设的 $\mathcal D$ 必是预序，所以定理的适用范围很窄。例如 $\mathcal C,\mathcal D$ 都是完备格时，定理说保任意下确界的保序映射 $G$ 有左伴随，且 $F(x)=\inf\{y\in\mathcal D:x\le G(y)\}$。
