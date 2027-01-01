
/* ========================================
   dodomenu - storage.js
   공통 데이터 저장 및 불러오기
   ======================================== */


/* 1. 저장 데이터 구분용 접두사 */

const PREFIX = 'dodomenu_';


/* 2. 데이터 저장 */

export function saveData(key, value) {

    localStorage.setItem(
        PREFIX + key,
        JSON.stringify(value)
    );

}


/* 3. 데이터 불러오기 */

export function loadData(key, defaultValue = null) {

    const data = localStorage.getItem(PREFIX + key);

    if (data === null) {
        return defaultValue;
    }

    try {
        return JSON.parse(data);
    } catch (error) {
        console.error('데이터 읽기 오류:', key, error);
        return defaultValue;
    }

}


/* 4. 데이터 삭제 */

export function deleteData(key) {

    localStorage.removeItem(PREFIX + key);

}
