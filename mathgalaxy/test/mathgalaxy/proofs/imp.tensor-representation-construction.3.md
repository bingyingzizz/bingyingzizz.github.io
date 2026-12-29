# 按双线性泛性质延拓并在纯张量上检验复合
`imp.tensor-representation-construction` · 推出 · strong 边 · 根 `../`

`thm.tensor-universal-property` 张量积的万有性质 + `def.g-module` 群模 + `def.representation-morphism` 表示同态 + `def.tensor-representation` 张量积表示 + `def.functor` 函子 → `prop.tensor-representation-construction` 张量积表示的良定义与函子性

再对可复合交织映射 $f':V'\to V'',q':W'\to W''$ 在纯张量上检验，有
$$\operatorname{id}_V\otimes\operatorname{id}_W=\operatorname{id}_{V\otimes W},\qquad (f'\otimes q')(f\otimes q)=(f'f)\otimes(q'q).$$
纯张量张成全空间，故等式对所有向量成立，所述构造确为二元函子。
