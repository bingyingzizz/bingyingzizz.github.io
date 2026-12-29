# 嵌入 $\mathbb{Q}/\mathbb{Z}$ 的积，再从 $\mathbb Z$ 余诱导到 $R$
`imp.enough-injectives` · 推出 · strong 边 · 根 `../`

`prop.character-cogenerator` 特征标分离点 + `def.coinduced-module` 余诱导模 + `prop.coinduction-adjunction` 标量限制与余诱导的伴随 → `thm.mod-enough-injectives` 足够多内射对象

**再嵌入余诱导模。** 沿唯一的含幺环同态 $\mathbb Z\to R$ 取余诱导模 $\operatorname{Hom}_{\mathbb{Z}}(R, E)$，左作用为 $(s\cdot h)(r)=h(rs)$。由 `prop.coinduction-adjunction`，加法映射 $j$ 对应 $R$-线性映射
$$M\longrightarrow\operatorname{Hom}_{\mathbb{Z}}(R, E),\qquad m\longmapsto\bigl(r\mapsto j(rm)\bigr).$$
右端的函数在 $r=1$ 处的值是 $j(m)$，而 $j$ 单，故这个映射也是单射。因 $E$ 内射，同一命题说明 

> 续见 proofs/imp.enough-injectives.3.md
