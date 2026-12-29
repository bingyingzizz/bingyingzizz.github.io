# 用扩张模的生成元构造伴随
`imp.scalar-extension-adjunction` · 推出 · strong 边 · 根 `../`

`def.scalar-extension` 标量扩张 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.adjoint` 伴随函子 → `prop.scalar-extension-adjunction` 标量扩张与限制互为伴随

令 $S$ 的右 $R$ 作用为 $s\cdot r=sf(r)$。对 $S$-线性 $g$，映射 $\varphi(m)=g(1\otimes m)$ 满足 $\varphi(rm)=g(f(r)\otimes m)=f(r)\varphi(m)$。反之，给定这样的 $R$-线性 $\varphi$，双加性映射 $(s,m)\mapsto s\varphi(m)$ 满足 $sf(r)\varphi(m)=s\varphi(rm)$，故由平衡性诱导 $S$-线性映射。两构造在 $1\otimes m$ 及其 $S$ 倍数上互逆，且预合成模映射或后合成模映射均与公式相容，故自然。恒等映射的转置给出所列单位和余单位。三角复合分别送 $s\otimes m$ 到 $s\otimes1\otimes m$ 再到 $s\otimes m$，送 $p$ 到 $1\otimes p$ 再到 $p$。
