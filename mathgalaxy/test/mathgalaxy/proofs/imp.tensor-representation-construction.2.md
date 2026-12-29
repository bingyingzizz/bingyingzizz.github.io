# 按双线性泛性质延拓并在纯张量上检验复合
`imp.tensor-representation-construction` · 推出 · strong 边 · 根 `../`

`thm.tensor-universal-property` 张量积的万有性质 + `def.g-module` 群模 + `def.representation-morphism` 表示同态 + `def.tensor-representation` 张量积表示 + `def.functor` 函子 → `prop.tensor-representation-construction` 张量积表示的良定义与函子性

同理，由双线性映射 $(v,w)\mapsto f(v)\otimes q(w)$ 唯一确定 $f\otimes q$。令 $\tau'$ 为靶张量积表示的作用，由交织条件，
$$(f\otimes q)\tau(g)(v\otimes w)=f(\rho(g)v)\otimes q(\sigma(g)w)=\tau'(g)(f(v)\otimes q(w)).$$
再次利用纯张量张成，得到 $(f\otimes q)\tau(g)=\tau'(g)(f\otimes q)$。对零表示同样适用，公式给出零空间上的唯一线性算子，其恒等即零算子。

> 续见 proofs/imp.tensor-representation-construction.3.md
