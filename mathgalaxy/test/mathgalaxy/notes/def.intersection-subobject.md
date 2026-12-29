# 子对象的交　`def.intersection-subobject`　·　说明
根 `../`

沿代表 $Z$ 的单态射取 $Y$ 的原像，得到 $Z$ 的子对象，再与 $Z\rightarrowtail X$ 复合，就得到作为 $X$ 的子对象的交。在集合范畴中这给出通常的集合交，见 `def.union-inter`。

**消歧**：一般范畴里对象之间没有「交」；能谈的是**子对象的交**（纤维交），且要求相应的纤维积存在。

**为什么用纤维积**：交要表达「同时落在 $Y$ 与 $Z$ 里」。用元素说，就是 $t \in Y \cap Z$；不用元素说，就是 $T \to X$ 同时分解过 $Y \rightarrowtail X$ 与 $Z \rightarrowtail X$。纤维积的泛性正是这个「同时分解」的万有解；于是任何满足该性质的对象都唯一地分解过 $Y \times_{X} Z$，即它是最大下界。

这一对单态射的拉回存在即可。它到原对象的复合是单态射，最大下界性质见 `prop.mono-base-change`。

> 续见 notes/def.intersection-subobject.2.md
