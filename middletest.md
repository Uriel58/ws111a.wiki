https://www.runoob.com/python3/python3-tutorial.html

https://kh-coding.blogspot.com/p/python-46.html?fbclid=IwAR1fGIL7Xvs4P8sINxyhm9aSjmW5EKUW415yJNiVPAfWWIdlCykCGd7IJew

使用python3

python(python2有些問題所以不用)

輸出hello world

```
#!/usr/bin/python3
 
print("Hello, World!")
```

輸出你好，世界(並有中文支援)

```
#!/usr/bin/python
# -*- coding: UTF-8 -*-

print ("你好，世界")
```



```
$ python               # 啟動交互式編程
$ python test.py       # 執行test.py
$ chmod +x test.py     # 腳本文件添加可執行權限
$ ./test.py
```

# 語法

可以同一行顯示多條語句，用;分開

```
print ( 'hello' ); print ( 'runoob' ); 
```

output:

hello
runoob 

```
語句中包含[], {} 或() 括號就不需要使用多行連接符
ex:days = [ 'Monday' , 'Tuesday' , 'Wednesday' , 'Thursday' , 'Friday' ]
單行註釋採用#開頭
'''
這是多行註釋，使用單引號。
這是多行註釋，使用單引號。
這是多行註釋，使用單引號。
'''

"""
這是多行註釋，使用雙引號。
這是多行註釋，使用雙引號。
這是多行註釋，使用雙引號。
"""
```

Python 保留字符

| and      | exec    | not    |
| -------- | ------- | ------ |
| assert   | finally | or     |
| break    | for     | pass   |
| class    | from    | print  |
| continue | global  | raise  |
| def      | if      | return |
| del      | import  | try    |
| elif     | in      | while  |
| else     | is      | with   |
| except   | lambda  | yield  |

test.py(if else):

1. if
2. elif
3. else

```
if True :
    print ( "Answer" )
if False :
    print ( "True" )
else :
    print ( "Answer" )
    # 沒有嚴格縮進，在執行時會報錯
  print ( "False" )
```

上面代表格是很重要，print ( "False" )需對齊(tab)



```
import sys ; x = 'runoob' ; sys . stdout . write ( x + '\n' ) 
#output:
runoob
```



```
\n實現換行
#!/usr/bin/python
# -*- coding: UTF-8 -*-

x = "a"
y = "b"
# 換行輸出
print x
print y

print '---------'
# 不換行輸出
print x ,
print y ,

# 不換行輸出
print x , y

input ( "按下enter 鍵退出，其他任意鍵顯示...\n" )
#可以輸入
```



# 變量

設定變量

```
counter = 100 # 赋值整型变量
miles = 1000.0 # 浮点型
name = "John" # 字符串

print (counter)
print (miles)
print (name)
a = b = c = 1
a , b , c = 1 , 2 , “約翰” 
```

1. Numbers（數字）
2. String（字符串）
3. List（列表）
4. Tuple（元組）
5. Dictionary（字典）