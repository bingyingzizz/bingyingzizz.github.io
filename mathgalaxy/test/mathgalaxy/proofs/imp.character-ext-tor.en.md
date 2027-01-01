# imp.character-ext-tor · implication · stale translation

thm.ext-balanced + prop.tor-balanced + prop.qz-divisible-injective + cor.noetherian-finite-sum + prop.noetherian-module-equivalences + def.noetherian-module + prop.balanced-tensor-universal ⇒ prop.character-ext-tor

Apply the evaluation pairing for finite free modules degree by degree

[Chinese original] 取 $L$ 的逐项有限自由消解 $P$。由 `prop.balanced-tensor-universal`，配对 $\chi\otimes x\mapsto[f\mapsto\chi(f(x))]$ 给出 $M^+\otimes_R P_i\to\operatorname{Hom}_R(P_i,M)^+$，因为 $\chi(rf(x))=\chi(f(rx))$。这里右作用定义为 $(\chi r)(m)=\chi(rm)$。配对与自由模映射的代入及系数模映射的后合成相容，故自然且与微分交换。取有限基时两端都识别为同一有限份 $M^+$ 的直和，映射是恒等。由 `prop.qz-divisible-injective`，特征标的值域是内射群，故特征对偶正合，交换核与余核，故对偶后上同调变为同调。再用 `thm.ext-balanced` 及 `prop.tor-balanced` 即得同构。

> continued in proofs/imp.character-ext-tor.en.2.md
