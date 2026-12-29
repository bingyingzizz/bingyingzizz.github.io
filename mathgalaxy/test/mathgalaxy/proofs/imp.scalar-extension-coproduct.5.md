# 由交换环的推出得到代数余积，再验证基变换公式
`imp.scalar-extension-coproduct` · 推出 · strong 边 · 根 `../`

`prop.ring-tensor-coproduct` 交换环的纤维余积是张量积 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.algebra-over-ring` 环上的代数 → `prop.scalar-extension-coproduct` 纤维余积与基变换

最后，$(s,t,m,n)\mapsto sm\otimes tn$ 对每对张量变量双线性，分别满足 $R$-平衡，故下降为作用映射。结合律和单位律在纯张量上由各自的模公理成立，再由双线性得到一般情形。

> 几何对偶：$\operatorname{Spec}(S \otimes_{R} T) \cong \operatorname{Spec} S \times_{\operatorname{Spec} R} \operatorname{Spec} T$。环的推出对应概形的纤维积，这就是「基变换」这个名字的来源。
