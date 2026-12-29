# 预层范畴　`def.presheaf-cat`　·　说明
根 `../`

这里的函子范畴以反范畴为源，仍是小源、局部小靶的情形。若改用大范畴作源，则必须另行核实大小条件。自然变换集为何小，见 `prop.natural-composition`。

把幺半群 $M$ 看作只有一个对象、态射恰为 $M$ 的元素的范畴，约定 $m\circ n=mn$。预层的反变性对应右作用，记 $x\cdot m=T(m)(x)$，则 $(x\cdot m)\cdot n=T(mn)(x)$。群作用给出的例子见 `ex.presheaf-projective-failure`。
