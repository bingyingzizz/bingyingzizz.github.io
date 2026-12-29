# imp.real-exp-log · implication · draft translation

def.log-function + prop.exp-real-range + prop.exp-properties + thm.monotone-inverse + prop.limit-arithmetic ⇒ prop.log-properties

The exponential addition formula and the difference quotient of the inverse function

By `prop.exp-real-range`, the real exponential is a continuous strictly increasing bijection from $\mathbb R$ to the positive real axis. By `def.log-function` and `thm.monotone-inverse`, its inverse $\log$ is continuous on the positive real axis.

Given $x,y>0$, `prop.exp-properties` gives $\exp(\log x+\log y)=xy=\exp(\log(xy))$. Injectivity then gives $\log(xy)=\log x+\log y$.

> continued in proofs/imp.real-exp-log.en.2.md
