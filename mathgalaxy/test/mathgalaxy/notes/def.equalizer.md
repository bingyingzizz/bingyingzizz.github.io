# 等化子 / 余等化子　`def.equalizer`　·　说明
根 `../`

这里的 $\ker(f,g)$ 和 $\operatorname{coker}(f,g)$ 针对平行态射对，并不要求范畴有零态射。单个态射的核与余核取另一条箭头为零，分别见 `def.kernel` 与 `def.cokernel`；等化子是单态射、余等化子是满态射的证明见 `prop.equalizer-mono`。

- 在集合范畴中，等化子是等值子集 $\{x\in X:f(x)=g(x)\}$ 的包含，余等化子是按 $f(x)\sim g(x)$ 生成的等价关系取商得到的自然投影，见 `def.quotient-set` 与 `prop.set-effective-quotient`。
- 在拓扑空间范畴中，等化子取子空间拓扑，余等化子取商拓扑。
- 在阿贝尔群范畴中，分别取 $f-g$ 的核与余核。
