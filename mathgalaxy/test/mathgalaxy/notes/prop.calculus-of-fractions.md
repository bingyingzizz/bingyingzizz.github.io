# 分式演算下的局部化　`prop.calculus-of-fractions`　·　说明
根 `../`

由 `prop.localization-paths`，少了 Ore 或消去条件，局部化仍然存在，但它的 Hom **一般不是**单屋顶分式的商集。例如在只有 $X\to Z\leftarrow Y$ 的自由范畴中让 $W$ 包含全部恒等态射，并且只额外反转 $Y\to Z$，会产生态射 $X\to Y$，而没有以 $X$ 为左脚、且脚属于 $W$ 的屋顶能表示它。

两个条件的左右不能调换。在非空有限集与满射的范畴中取 $W$ 为全部态射，「$f\circ t=g\circ t$ 推出 $s\circ f=s\circ g$」自动成立（满射右可消），但条件 3 失败。取 $f,g$ 为二元集上的恒等与交换，$t$ 为到单点的满射，虽有 $tf=tg$，却不存在满射 $s$ 使 $fs=gs$。

分母置于左脚，复合时使用条件 2 寻找共同加细。局部化 Hom 的滤过余极限描述见 `prop.localization-hom-colim`。

分式演算是一条足够好用的**充分**条件，不是局部化存在的判据。
