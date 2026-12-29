# Stolz–Cesàro 定理　`thm.stolz-cesaro`　·　说明
根 `../`

这是离散版 L'Hôpital 法则，把导数之比换成相邻差分之比。

例：$x_n=H_n=1+1/2+\cdots+1/n$，$y_n=\log n$，则 $\Delta x_n=1/(n+1)$、$\Delta y_n=\log((n+1)/n)\sim1/n$，故 $H_n/\log n\to1$。

定理假设差分比有极限，只知商列有极限不能反推。取 $x_n=(-1)^n$、$y_n=n$，则 $x_n/y_n\to0$，差分比却在 $2$ 与 $-2$ 之间交替。

$y_n$ 的单调性不能去掉。对 $k\ge2$ 取

$$x_{2k}=k,\quad x_{2k+1}=0,\qquad y_{2k}=k,\quad y_{2k+1}=k^3.$$

此时 $y_n\to+\infty$，偶数步与奇数步的差分比分别为

$$\frac{-k}{k^3-k}\to0,\qquad \frac{k+1}{k+1-k^3}\to0,$$

但 $x_{2k}/y_{2k}=1$、$x_{2k+1}/y_{2k+1}=0$，商列不收敛。
