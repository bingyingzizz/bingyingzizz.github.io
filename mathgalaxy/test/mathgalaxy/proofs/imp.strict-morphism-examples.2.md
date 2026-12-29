# 经值域分解，再用不连续的逆函数给出反例
`imp.strict-morphism-examples` · 推出 · strong 边 · 根 `../`

`def.mono` 单态射与满态射 + `prop.set-mono-epi` 集合范畴中的单态射与满态射 + `def.strict-morphism` 严格态射 + `def.image` 像 / 余像 + `def.category-of-abelian-groups` 阿贝尔群范畴 Ab + `def.quotient-group` 商群 + `def.category-of-topological-spaces` 拓扑空间范畴 Top → `prop.strict-morphism-examples` 集合、阿贝尔群与拓扑空间中的严格态射

在这两个范畴中把 $f:X\to Y$ 写成满射 $q:X\to f(X)$ 后接含入 $m:f(X)\to Y$。若 $f=m'a'$ 且 $m'$ 单，则 $f(x)\mapsto a'(x)$ 良定义，且是唯一的像比较映射。若 $f=b'q'$ 且 $q'$ 满，则 $q'(x)\mapsto f(x)$ 良定义，且是唯一的余像比较映射。对于群，两式逐项相加即知保持加法。故像和余像的中间对象都可取 $f(X)$，恒等同构给出严格性。

> 续见 proofs/imp.strict-morphism-examples.3.md
