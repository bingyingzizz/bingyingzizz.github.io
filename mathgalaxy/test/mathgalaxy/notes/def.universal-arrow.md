# 泛箭头　`def.universal-arrow`　·　说明
根 `../`

$X\downarrow G$ 中从 $(L,\eta)$ 到 $(Y,f)$ 的态射正是满足 $G(u)\eta=f$ 的 $u$，$F\downarrow Y$ 中从 $(X,g)$ 到 $(R,\varepsilon)$ 的态射正是满足 $\varepsilon F(v)=g$ 的 $v$，这就给出两处等价。

始对象是空图的余极限，终对象是空图的极限。由 `prop.limit-cone-unique`，同一方向的两个泛箭头之间有唯一相容的同构。

例如，图 $D$ 的极限锥是从常图函子 $\Delta$ 到 $D$ 的泛箭头，余极限余锥是从 $D$ 到 $\Delta$ 的泛箭头。若 $\mathcal C,\mathcal D$ 局部小，从 $X$ 到 $G$ 的泛箭头也就是函子 $\operatorname{Hom}_{\mathcal C}(X,G(-))$ 的万有元素。逐个对象给定泛箭头就得到伴随，见 `prop.adjunction-universal-arrows`。
