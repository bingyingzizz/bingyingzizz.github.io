# 将模的张量与 Hom 伴随限制到域
`imp.tensor-hom-adjunction` · 推出 · strong 边 · 根 `../`

`thm.hom-tensor-adjunction-mod` 张量与内同态的伴随 + `thm.tensor-universal-property` 张量积的万有性质 → `prop.tensor-hom-adjunction` 张量 ⊣ 内 Hom

在模的伴随同构中取 $R=K$、$M=W$、$N=V$、$P=U$。模同态正是线性映射。经张量积万有性质给出的保纯张量同构，模的张量积可换为按基构造的空间，故对应仍为 $f\mapsto(w\mapsto(v\mapsto f(w\otimes v)))$。

给定线性映射 $a:W'\to W$、$b:U\to U'$，万有性质给出 $a\otimes 1_V:w'\otimes v\mapsto a(w')\otimes v$。由纯张量张成，恒等映射与复合在张量化后分别保持恒等与复合，因而这确实给出函子。将 $b\circ f\circ(a\otimes 1_V)$ 代入上式，所得映射在 $w',v$ 处取值为 $b(f(a(w')\otimes v))$，恰是先作对应再分别预合成与后合成的结果。故对应对两个变量自然。
